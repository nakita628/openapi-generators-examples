import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator('query', Type.Object({ force: Type.Optional(Type.String({ examples: [false] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator('json', UpdateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/push',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/merge',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/reset',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/restore',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    tbValidator(
      'param',
      Type.Object({
        branch_id_or_ref: Type.Union(
          [
            Type.String({
              pattern: '^[a-z]+$',
              minLength: 20,
              maxLength: 20,
              description: 'Project ref',
              examples: ['abcdefghijklmnopqrst'],
            }),
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              deprecated: true,
            }),
          ],
          { examples: ['abcdefghijklmnopqrst'] },
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        included_schemas: Type.Optional(Type.String({ examples: ['public,auth'] })),
        pgdelta: Type.Optional(Type.String({ examples: ['true'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/projects', (c) => { throw new Error('Not implemented') })
  .post('/v1/projects', tbValidator('json', V1CreateProjectBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/available-regions',
    tbValidator(
      'query',
      Type.Object({
        organization_slug: Type.String({ examples: ['tsrqponmlkjihgfedcba'] }),
        continent: Type.Optional(
          Type.Union(
            [
              Type.Literal('NA'),
              Type.Literal('SA'),
              Type.Literal('EU'),
              Type.Literal('AF'),
              Type.Literal('AS'),
              Type.Literal('OC'),
              Type.Literal('AN'),
            ],
            { examples: ['NA'] },
          ),
        ),
        desired_instance_size: Type.Optional(
          Type.Union([
            Type.Literal('nano'),
            Type.Literal('micro'),
            Type.Literal('small'),
            Type.Literal('medium'),
            Type.Literal('large'),
            Type.Literal('xlarge'),
            Type.Literal('2xlarge'),
            Type.Literal('4xlarge'),
            Type.Literal('8xlarge'),
            Type.Literal('12xlarge'),
            Type.Literal('16xlarge'),
            Type.Literal('24xlarge'),
            Type.Literal('24xlarge_optimized_memory'),
            Type.Literal('24xlarge_optimized_cpu'),
            Type.Literal('24xlarge_high_memory'),
            Type.Literal('48xlarge'),
            Type.Literal('48xlarge_optimized_memory'),
            Type.Literal('48xlarge_optimized_cpu'),
            Type.Literal('48xlarge_high_memory'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .post('/v1/organizations', tbValidator('json', CreateOrganizationV1Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['66666666-6666-4666-8666-666666666666'],
        }),
        response_type: Type.Union(
          [Type.Literal('code'), Type.Literal('token'), Type.Literal('id_token token')],
          { examples: ['code'] },
        ),
        redirect_uri: Type.String({ examples: ['https://app.acme.com/auth/callback'] }),
        scope: Type.Optional(Type.String({ examples: ['projects:read projects:write'] })),
        state: Type.Optional(Type.String({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        response_mode: Type.Optional(Type.String({ examples: ['query'] })),
        code_challenge: Type.Optional(
          Type.String({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
        ),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('sha256'), Type.Literal('S256')], {
            examples: ['S256'],
          }),
        ),
        organization_slug: Type.Optional(
          Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        project_ref: Type.Optional(
          Type.String({
            pattern: '^[a-z]+$',
            minLength: 20,
            maxLength: 20,
            examples: ['abcdefghijklmnopqrst'],
          }),
        ),
        target_flow: Type.Optional(Type.String()),
        resource: Type.Optional(
          Type.String({ format: 'uri', examples: ['https://mcp.supabase.com/projects'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', tbValidator('form', OAuthTokenBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/revoke', tbValidator('json', OAuthRevokeTokenBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/oauth/authorize/project-claim',
    tbValidator(
      'query',
      Type.Object({
        project_ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        client_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['66666666-6666-4666-8666-666666666666'],
        }),
        response_type: Type.Union(
          [Type.Literal('code'), Type.Literal('token'), Type.Literal('id_token token')],
          { examples: ['code'] },
        ),
        redirect_uri: Type.String({ examples: ['https://app.acme.com/auth/callback'] }),
        state: Type.Optional(Type.String({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        response_mode: Type.Optional(Type.String({ examples: ['query'] })),
        code_challenge: Type.Optional(
          Type.String({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
        ),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('sha256'), Type.Literal('S256')], {
            examples: ['S256'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets',
    tbValidator(
      'query',
      Type.Object({
        project_ref: Type.Optional(
          Type.String({
            pattern: '^[a-z]+$',
            minLength: 20,
            maxLength: 20,
            examples: ['abcdefghijklmnopqrst'],
          }),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        sort_by: Type.Optional(Type.Union([Type.Literal('name'), Type.Literal('inserted_at')])),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['44444444-4444-4444-8444-444444444444'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:ref/actions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 10,
              () => 'must be >= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        run_id: Type.String({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        run_id: Type.String({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    tbValidator('json', UpdateRunStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        run_id: Type.String({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ reveal: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/api-keys',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ reveal: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    tbValidator('json', CreateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ enabled: Type.String({ examples: ['true'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['22222222-2222-4222-8222-222222222222'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ reveal: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['22222222-2222-4222-8222-222222222222'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reveal: Type.Optional(Type.String({ examples: [true] })),
        was_compromised: Type.Optional(Type.String({ examples: [false] })),
        reason: Type.Optional(Type.String({ examples: ['rotating_key'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['22222222-2222-4222-8222-222222222222'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ reveal: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    tbValidator('json', UpdateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/branches',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/branches',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        name: Type.String({ examples: ['preview-login-page'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ remove_addon: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateCustomHostnameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/jit-access',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/jit-access',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', JitAccessRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', RemoveNetworkBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', NetworkRestrictionsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', NetworkRestrictionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', NetworkRestrictionsReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdatePgsodiumConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/postgrest',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1UpdatePostgrestConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1UpdateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/secrets',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/secrets',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/secrets',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', DeleteSecretsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', SslEnforcementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        included_schemas: Type.Optional(
          Type.String({ examples: ['public,auth'], default: 'public' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/upgrade',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpgradeDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tracking_id: Type.Optional(
          Type.String({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/readonly',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', SetUpReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', RemoveReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/health',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        services: Type.Union(
          [
            Type.String({
              description:
                'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
              examples: [['auth,db', 'auth']],
            }),
            Type.Array(
              Type.Union([
                Type.Literal('auth'),
                Type.Literal('db'),
                Type.Literal('db_postgres_user'),
                Type.Literal('pooler'),
                Type.Literal('realtime'),
                Type.Literal('rest'),
                Type.Literal('storage'),
                Type.Literal('pg_bouncer'),
              ]),
              {
                description: 'Array of enums.',
                examples: [['{field}=auth&{field}=db', '{field}=auth']],
              },
            ),
          ],
          { examples: [['auth,db', 'auth']] },
        ),
        timeout_ms: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['33333333-3333-4333-8333-333333333333'],
        }),
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['33333333-3333-4333-8333-333333333333'],
        }),
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['33333333-3333-4333-8333-333333333333'],
        }),
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateAuthConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateThirdPartyAuthBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        tpa_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['88888888-8888-4888-8888-888888888888'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        tpa_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['88888888-8888-4888-8888-888888888888'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/pause',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restart',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/restore',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', ApplyProjectAddonBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        addon_variant: Type.Union(
          [
            Type.Union([
              Type.Literal('ci_micro'),
              Type.Literal('ci_small'),
              Type.Literal('ci_medium'),
              Type.Literal('ci_large'),
              Type.Literal('ci_xlarge'),
              Type.Literal('ci_2xlarge'),
              Type.Literal('ci_4xlarge'),
              Type.Literal('ci_8xlarge'),
              Type.Literal('ci_12xlarge'),
              Type.Literal('ci_16xlarge'),
              Type.Literal('ci_24xlarge'),
              Type.Literal('ci_24xlarge_optimized_cpu'),
              Type.Literal('ci_24xlarge_optimized_memory'),
              Type.Literal('ci_24xlarge_high_memory'),
              Type.Literal('ci_48xlarge'),
              Type.Literal('ci_48xlarge_optimized_cpu'),
              Type.Literal('ci_48xlarge_optimized_memory'),
              Type.Literal('ci_48xlarge_high_memory'),
            ]),
            Type.Literal('cd_default'),
            Type.Union([Type.Literal('pitr_7'), Type.Literal('pitr_14'), Type.Literal('pitr_28')]),
            Type.Literal('ipv4_default'),
          ],
          { examples: ['pitr_7'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/claim-token',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/claim-token',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ lint_type: Type.Optional(Type.Literal('sql', { examples: ['sql'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sql: Type.Optional(
          Type.String({ examples: ['select event_message from edge_logs limit 10'] }),
        ),
        lql: Type.Optional(Type.String({ examples: ['s:event_message'] })),
        iso_timestamp_start: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            examples: ['2025-03-01T00:00:00Z'],
          }),
        ),
        iso_timestamp_end: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            examples: ['2025-03-01T23:59:59Z'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1PostProjectLogsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        interval: Type.Optional(
          Type.Union(
            [
              Type.Literal('15min'),
              Type.Literal('30min'),
              Type.Literal('1hr'),
              Type.Literal('3hr'),
              Type.Literal('1day'),
              Type.Literal('3day'),
              Type.Literal('7day'),
            ],
            { examples: ['1day'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        interval: Type.Union(
          [Type.Literal('15min'), Type.Literal('1hr'), Type.Literal('3hr'), Type.Literal('1day')],
          { examples: ['1hr'] },
        ),
        function_id: Type.String({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', V1UpsertMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', V1CreateMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ gte: Type.String({ pattern: '^\\d+$', examples: ['20250312000000'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        version: Type.String({ pattern: '^\\d+$', examples: ['20250312000000'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        version: Type.String({ pattern: '^\\d+$', examples: ['20250312000000'] }),
      }),
    ),
    tbValidator('json', V1PatchMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1RunQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1ReadOnlyQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/context',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/password',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1UpdatePasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/jit',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', AuthorizeJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', InviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', AcceptInviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        invite_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['55555555-5555-4555-8555-555555555555'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        user_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['55555555-5555-4555-8555-555555555555'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ schema: Type.Optional(Type.String({ default: 'public' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/functions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', BulkUpdateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        slug: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
        ),
        name: Type.Optional(Type.String({ examples: ['Hello World'] })),
        verify_jwt: Type.Optional(Type.String({ examples: [true] })),
        import_map: Type.Optional(Type.String({ examples: [false] })),
        entrypoint_path: Type.Optional(Type.String({ examples: ['index.ts'] })),
        import_map_path: Type.Optional(Type.String({ examples: ['import_map.json'] })),
        ezbr_sha256: Type.Optional(
          Type.String({
            examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
          }),
        ),
      }),
    ),
    tbValidator('json', V1CreateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        slug: Type.Optional(
          Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$', examples: ['hello-world'] }),
        ),
        bundleOnly: Type.Optional(Type.String({ examples: [false] })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          file: Type.Array(Type.String()),
          metadata: Type.Object({
            entrypoint_path: Type.String(),
            import_map_path: Type.Optional(Type.String()),
            static_patterns: Type.Optional(Type.Array(Type.String())),
            verify_jwt: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            name: Type.Optional(Type.String()),
          }),
        },
        {
          examples: [
            {
              file: ['./supabase/functions/hello-world/index.ts'],
              metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        function_slug: Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        function_slug: Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        function_slug: Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        slug: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
        ),
        name: Type.Optional(Type.String({ examples: ['Hello World'] })),
        verify_jwt: Type.Optional(Type.String({ examples: [true] })),
        import_map: Type.Optional(Type.String({ examples: [false] })),
        entrypoint_path: Type.Optional(Type.String({ examples: ['index.ts'] })),
        import_map_path: Type.Optional(Type.String({ examples: ['import_map.json'] })),
        ezbr_sha256: Type.Optional(
          Type.String({
            examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
          }),
        ),
      }),
    ),
    tbValidator('json', V1UpdateFunctionBodyJsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        function_slug: Type.String({ pattern: '^[A-Za-z0-9_-]+$', examples: ['hello-world'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/disk',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', DiskRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/storage',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateStorageConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateSupavisorConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', UpdateRealtimeConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', CreateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        provider_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['77777777-7777-4777-8777-777777777777'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        provider_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['77777777-7777-4777-8777-777777777777'],
        }),
      }),
    ),
    tbValidator('json', UpdateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
        provider_id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          examples: ['77777777-7777-4777-8777-777777777777'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1RestorePitrBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String({ maxLength: 20 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1RestorePointPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1RestoreBackupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1UpdateBackupScheduleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    tbValidator(
      'param',
      Type.Object({
        ref: Type.String({
          pattern: '^[a-z]+$',
          minLength: 20,
          maxLength: 20,
          examples: ['abcdefghijklmnopqrst'],
        }),
      }),
    ),
    tbValidator('json', V1UndoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/members',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
        token: Type.String({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
        token: Type.String({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/projects',
    tbValidator(
      'param',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String({ examples: ['acme'] })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('name_asc'),
              Type.Literal('name_desc'),
              Type.Literal('created_asc'),
              Type.Literal('created_desc'),
            ],
            { examples: ['created_desc'], default: 'name_asc' },
          ),
        ),
        statuses: Type.Optional(Type.String({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

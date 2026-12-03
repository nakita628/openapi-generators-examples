import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const databasesHandler = new Hono()
  .get(
    '/databases',
    describeRoute({
      operationId: 'listDatabases',
      summary: 'List Databases',
      description:
        'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
      tags: ['Databases'],
      responses: {
        '200': {
          description: 'List of linked databases',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({ description: 'Database instance ID' }),
                      uuid: Type.String({ format: 'uuid', description: 'Unique identifier' }),
                      name: Type.String({ description: 'Display name' }),
                      repository_url: Type.String({ description: 'GitHub repository URL' }),
                      sync_strategy: Type.Integer({
                        description: 'Auto-sync interval in minutes (0 = manual only)',
                      }),
                      auto_pull: Type.Integer({
                        description: 'Whether to automatically pull updates (0 or 1)',
                      }),
                      enabled: Type.Integer({
                        description: 'Whether the database is active (0 or 1)',
                      }),
                      is_private: Type.Integer({
                        description: 'Whether the repository is private (0 or 1)',
                      }),
                      local_ops_enabled: Type.Integer({
                        description: 'Whether local ops editing is enabled (0 or 1)',
                      }),
                      git_user_name: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Git user name for commits' }),
                          Type.Null(),
                        ]),
                      ),
                      git_user_email: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Git user email for commits' }),
                          Type.Null(),
                        ]),
                      ),
                      conflict_strategy: Type.Union(
                        [Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')],
                        {
                          description:
                            'How to handle conflicts between local tweaks and upstream updates',
                        },
                      ),
                      last_synced_at: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Last successful sync timestamp' }),
                          Type.Null(),
                        ]),
                      ),
                      created_at: Type.String({ description: 'Creation timestamp' }),
                      updated_at: Type.String({ description: 'Last update timestamp' }),
                      hasPat: Type.Boolean({
                        description: 'Whether a personal access token is configured',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Databases' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    describeRoute({
      operationId: 'createDatabase',
      summary: 'Link Database',
      description:
        'Clones the repository, validates its PCD manifest, and processes dependencies.\nThis is synchronous and may take several seconds for large repositories.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
      tags: ['Databases'],
      responses: {
        '201': {
          description: 'Database linked',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'Database instance ID' }),
                    uuid: Type.String({ format: 'uuid', description: 'Unique identifier' }),
                    name: Type.String({ description: 'Display name' }),
                    repository_url: Type.String({ description: 'GitHub repository URL' }),
                    sync_strategy: Type.Integer({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Type.Integer({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Type.Integer({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Type.Integer({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Type.Integer({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user name for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    git_user_email: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user email for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    conflict_strategy: Type.Union(
                      [Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')],
                      {
                        description:
                          'How to handle conflicts between local tweaks and upstream updates',
                      },
                    ),
                    last_synced_at: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Last successful sync timestamp' }),
                        Type.Null(),
                      ]),
                    ),
                    created_at: Type.String({ description: 'Creation timestamp' }),
                    updated_at: Type.String({ description: 'Last update timestamp' }),
                    hasPat: Type.Boolean({
                      description: 'Whether a personal access token is configured',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Name and repository URL are required' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '409': {
          description: 'A database with this name already exists',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'A database with this name already exists' },
            },
          },
        },
        '422': {
          description: 'Link failed (invalid URL, clone failure, bad manifest)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Repository not found or inaccessible' },
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Display name (must be unique)' }),
          repository_url: Type.String({ description: 'GitHub repository URL' }),
          branch: Type.Optional(
            Type.String({
              description: "Git branch to clone (defaults to remote's default branch)",
            }),
          ),
          personal_access_token: Type.Optional(
            Type.String({ description: 'GitHub PAT for private repos and push access' }),
          ),
          git_user_name: Type.Optional(
            Type.String({ description: 'Required when personal_access_token is set' }),
          ),
          git_user_email: Type.Optional(
            Type.String({ description: 'Required when personal_access_token is set' }),
          ),
          sync_strategy: Type.Optional(
            Type.Integer({
              description: 'Auto-sync interval in minutes (0 = manual only)',
              default: 0,
            }),
          ),
          auto_pull: Type.Optional(
            Type.Boolean({ description: 'Whether to automatically pull updates', default: false }),
          ),
          local_ops_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Force writes to local user ops even with a PAT (requires personal_access_token)',
              default: false,
            }),
          ),
          conflict_strategy: Type.Optional(
            Type.Union([Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')], {
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
              default: 'override',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:id',
    describeRoute({
      operationId: 'getDatabase',
      summary: 'Get Database',
      description:
        'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
      tags: ['Databases'],
      responses: {
        '200': {
          description: 'Database detail',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'Database instance ID' }),
                    uuid: Type.String({ format: 'uuid', description: 'Unique identifier' }),
                    name: Type.String({ description: 'Display name' }),
                    repository_url: Type.String({ description: 'GitHub repository URL' }),
                    sync_strategy: Type.Integer({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Type.Integer({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Type.Integer({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Type.Integer({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Type.Integer({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user name for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    git_user_email: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user email for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    conflict_strategy: Type.Union(
                      [Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')],
                      {
                        description:
                          'How to handle conflicts between local tweaks and upstream updates',
                      },
                    ),
                    last_synced_at: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Last successful sync timestamp' }),
                        Type.Null(),
                      ]),
                    ),
                    created_at: Type.String({ description: 'Creation timestamp' }),
                    updated_at: Type.String({ description: 'Last update timestamp' }),
                    hasPat: Type.Boolean({
                      description: 'Whether a personal access token is configured',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:id',
    describeRoute({
      operationId: 'deleteDatabase',
      summary: 'Unlink Database',
      description:
        'Removes the database row, deletes the cloned repository from disk,\nand cancels any scheduled sync jobs.\n',
      tags: ['Databases'],
      responses: {
        '204': { description: 'Database unlinked' },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:id',
    describeRoute({
      operationId: 'updateDatabase',
      summary: 'Update Database',
      description:
        'Partial update. Only the provided fields are changed. Unknown fields\nare silently ignored.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
      tags: ['Databases'],
      responses: {
        '200': {
          description: 'Database updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'Database instance ID' }),
                    uuid: Type.String({ format: 'uuid', description: 'Unique identifier' }),
                    name: Type.String({ description: 'Display name' }),
                    repository_url: Type.String({ description: 'GitHub repository URL' }),
                    sync_strategy: Type.Integer({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Type.Integer({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Type.Integer({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Type.Integer({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Type.Integer({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user name for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    git_user_email: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Git user email for commits' }),
                        Type.Null(),
                      ]),
                    ),
                    conflict_strategy: Type.Union(
                      [Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')],
                      {
                        description:
                          'How to handle conflicts between local tweaks and upstream updates',
                      },
                    ),
                    last_synced_at: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Last successful sync timestamp' }),
                        Type.Null(),
                      ]),
                    ),
                    created_at: Type.String({ description: 'Creation timestamp' }),
                    updated_at: Type.String({ description: 'Last update timestamp' }),
                    hasPat: Type.Boolean({
                      description: 'Whether a personal access token is configured',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error or empty body',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'No updatable fields provided' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
        '409': {
          description: 'A database with this name already exists',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'A database with this name already exists' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(Type.String({ description: 'Display name (must be unique)' })),
            personal_access_token: Type.Optional(
              Type.String({ description: 'GitHub PAT for private repos and push access' }),
            ),
            git_user_name: Type.Optional(
              Type.String({ description: 'Required when personal_access_token is set' }),
            ),
            git_user_email: Type.Optional(
              Type.String({ description: 'Required when personal_access_token is set' }),
            ),
            sync_strategy: Type.Optional(
              Type.Integer({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
            ),
            auto_pull: Type.Optional(
              Type.Boolean({ description: 'Whether to automatically pull updates' }),
            ),
            local_ops_enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Force writes to local user ops even with a PAT (requires personal_access_token)',
              }),
            ),
            conflict_strategy: Type.Optional(
              Type.Union([Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')], {
                description:
                  'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
              }),
            ),
          },
          { description: 'All fields are optional. Unknown fields are silently ignored.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:id/sync',
    describeRoute({
      operationId: 'syncDatabase',
      summary: 'Trigger Sync',
      description:
        'Async. Enqueues a `pcd.sync` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion.\n',
      tags: ['Databases'],
      responses: {
        '202': {
          description: 'Sync job enqueued',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jobId: Type.Integer({
                      description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
                    }),
                  }),
                ),
              ),
              example: { jobId: 42 },
            },
          },
        },
        '400': {
          description: 'Database is disabled',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Database is disabled' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Database instance ID',
                      }),
                      uuid: Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier',
                      }),
                      name: Schema.String.annotate({ description: 'Display name' }),
                      repository_url: Schema.String.annotate({
                        description: 'GitHub repository URL',
                      }),
                      sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Auto-sync interval in minutes (0 = manual only)',
                      }),
                      auto_pull: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Whether to automatically pull updates (0 or 1)',
                      }),
                      enabled: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Whether the database is active (0 or 1)',
                      }),
                      is_private: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Whether the repository is private (0 or 1)',
                      }),
                      local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Whether local ops editing is enabled (0 or 1)',
                      }),
                      git_user_name: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Git user name for commits',
                        }),
                      ),
                      git_user_email: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Git user email for commits',
                        }),
                      ),
                      conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
                        description:
                          'How to handle conflicts between local tweaks and upstream updates',
                      }),
                      last_synced_at: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Last successful sync timestamp',
                        }),
                      ),
                      created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
                      updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
                      hasPat: Schema.Boolean.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Database instance ID',
                    }),
                    uuid: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Unique identifier',
                    }),
                    name: Schema.String.annotate({ description: 'Display name' }),
                    repository_url: Schema.String.annotate({
                      description: 'GitHub repository URL',
                    }),
                    sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user name for commits',
                      }),
                    ),
                    git_user_email: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user email for commits',
                      }),
                    ),
                    conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                    last_synced_at: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Last successful sync timestamp',
                      }),
                    ),
                    created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
                    updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
                    hasPat: Schema.Boolean.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Display name (must be unique)' }),
          repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: "Git branch to clone (defaults to remote's default branch)",
            }),
          ),
          personal_access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
          ),
          git_user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          sync_strategy: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
          auto_pull: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to automatically pull updates' }),
          local_ops_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Force writes to local user ops even with a PAT (requires personal_access_token)',
          }),
          conflict_strategy: Schema.Literals(['override', 'align', 'ask'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('override')))
            .annotate({
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Database instance ID',
                    }),
                    uuid: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Unique identifier',
                    }),
                    name: Schema.String.annotate({ description: 'Display name' }),
                    repository_url: Schema.String.annotate({
                      description: 'GitHub repository URL',
                    }),
                    sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user name for commits',
                      }),
                    ),
                    git_user_email: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user email for commits',
                      }),
                    ),
                    conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                    last_synced_at: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Last successful sync timestamp',
                      }),
                    ),
                    created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
                    updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
                    hasPat: Schema.Boolean.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Database instance ID',
                    }),
                    uuid: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Unique identifier',
                    }),
                    name: Schema.String.annotate({ description: 'Display name' }),
                    repository_url: Schema.String.annotate({
                      description: 'GitHub repository URL',
                    }),
                    sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Auto-sync interval in minutes (0 = manual only)',
                    }),
                    auto_pull: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether to automatically pull updates (0 or 1)',
                    }),
                    enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the database is active (0 or 1)',
                    }),
                    is_private: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the repository is private (0 or 1)',
                    }),
                    local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether local ops editing is enabled (0 or 1)',
                    }),
                    git_user_name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user name for commits',
                      }),
                    ),
                    git_user_email: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Git user email for commits',
                      }),
                    ),
                    conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                    last_synced_at: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Last successful sync timestamp',
                      }),
                    ),
                    created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
                    updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
                    hasPat: Schema.Boolean.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name (must be unique)' }),
          ),
          personal_access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
          ),
          git_user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          git_user_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
          ),
          sync_strategy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Auto-sync interval in minutes (0 = manual only)',
            }),
          ),
          auto_pull: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to automatically pull updates' }),
          ),
          local_ops_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Force writes to local user ops even with a PAT (requires personal_access_token)',
            }),
          ),
          conflict_strategy: Schema.optionalKey(
            Schema.Literals(['override', 'align', 'ask']).annotate({
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
            }),
          ),
        }).annotate({
          description: 'All fields are optional. Unknown fields are silently ignored.',
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    jobId: Schema.Number.check(Schema.isInt()).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

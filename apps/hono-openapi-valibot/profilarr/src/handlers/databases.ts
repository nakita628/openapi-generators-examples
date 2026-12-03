import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Database instance ID'),
                    ),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Unique identifier'),
                    ),
                    name: v.pipe(v.string(), v.description('Display name')),
                    repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
                    sync_strategy: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Auto-sync interval in minutes (0 = manual only)'),
                    ),
                    auto_pull: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Whether to automatically pull updates (0 or 1)'),
                    ),
                    enabled: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Whether the database is active (0 or 1)'),
                    ),
                    is_private: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Whether the repository is private (0 or 1)'),
                    ),
                    local_ops_enabled: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Whether local ops editing is enabled (0 or 1)'),
                    ),
                    git_user_name: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
                    ),
                    git_user_email: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
                    ),
                    conflict_strategy: v.pipe(
                      v.picklist(['override', 'align', 'ask']),
                      v.description(
                        'How to handle conflicts between local tweaks and upstream updates',
                      ),
                    ),
                    last_synced_at: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Last successful sync timestamp'),
                      ),
                    ),
                    created_at: v.pipe(v.string(), v.description('Creation timestamp')),
                    updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
                    hasPat: v.pipe(
                      v.boolean(),
                      v.description('Whether a personal access token is configured'),
                    ),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database instance ID'),
                  ),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier'),
                  ),
                  name: v.pipe(v.string(), v.description('Display name')),
                  repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
                  sync_strategy: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Auto-sync interval in minutes (0 = manual only)'),
                  ),
                  auto_pull: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether to automatically pull updates (0 or 1)'),
                  ),
                  enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the database is active (0 or 1)'),
                  ),
                  is_private: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the repository is private (0 or 1)'),
                  ),
                  local_ops_enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether local ops editing is enabled (0 or 1)'),
                  ),
                  git_user_name: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
                  ),
                  git_user_email: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
                  ),
                  conflict_strategy: v.pipe(
                    v.picklist(['override', 'align', 'ask']),
                    v.description(
                      'How to handle conflicts between local tweaks and upstream updates',
                    ),
                  ),
                  last_synced_at: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
                  ),
                  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
                  updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
                  hasPat: v.pipe(
                    v.boolean(),
                    v.description('Whether a personal access token is configured'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
              example: { error: 'Repository not found or inaccessible' },
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Display name (must be unique)')),
        repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description("Git branch to clone (defaults to remote's default branch)"),
          ),
        ),
        personal_access_token: v.optional(
          v.pipe(v.string(), v.description('GitHub PAT for private repos and push access')),
        ),
        git_user_name: v.optional(
          v.pipe(v.string(), v.description('Required when personal_access_token is set')),
        ),
        git_user_email: v.optional(
          v.pipe(v.string(), v.description('Required when personal_access_token is set')),
        ),
        sync_strategy: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Auto-sync interval in minutes (0 = manual only)'),
        ),
        auto_pull: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to automatically pull updates'),
        ),
        local_ops_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
          ),
        ),
        conflict_strategy: v.pipe(
          v.optional(v.picklist(['override', 'align', 'ask']), 'override'),
          v.description(
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
          ),
        ),
      }),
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
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database instance ID'),
                  ),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier'),
                  ),
                  name: v.pipe(v.string(), v.description('Display name')),
                  repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
                  sync_strategy: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Auto-sync interval in minutes (0 = manual only)'),
                  ),
                  auto_pull: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether to automatically pull updates (0 or 1)'),
                  ),
                  enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the database is active (0 or 1)'),
                  ),
                  is_private: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the repository is private (0 or 1)'),
                  ),
                  local_ops_enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether local ops editing is enabled (0 or 1)'),
                  ),
                  git_user_name: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
                  ),
                  git_user_email: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
                  ),
                  conflict_strategy: v.pipe(
                    v.picklist(['override', 'align', 'ask']),
                    v.description(
                      'How to handle conflicts between local tweaks and upstream updates',
                    ),
                  ),
                  last_synced_at: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
                  ),
                  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
                  updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
                  hasPat: v.pipe(
                    v.boolean(),
                    v.description('Whether a personal access token is configured'),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database instance ID'),
                  ),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier'),
                  ),
                  name: v.pipe(v.string(), v.description('Display name')),
                  repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
                  sync_strategy: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Auto-sync interval in minutes (0 = manual only)'),
                  ),
                  auto_pull: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether to automatically pull updates (0 or 1)'),
                  ),
                  enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the database is active (0 or 1)'),
                  ),
                  is_private: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether the repository is private (0 or 1)'),
                  ),
                  local_ops_enabled: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Whether local ops editing is enabled (0 or 1)'),
                  ),
                  git_user_name: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
                  ),
                  git_user_email: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
                  ),
                  conflict_strategy: v.pipe(
                    v.picklist(['override', 'align', 'ask']),
                    v.description(
                      'How to handle conflicts between local tweaks and upstream updates',
                    ),
                  ),
                  last_synced_at: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
                  ),
                  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
                  updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
                  hasPat: v.pipe(
                    v.boolean(),
                    v.description('Whether a personal access token is configured'),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error or empty body',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
              example: { error: 'A database with this name already exists' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Display name (must be unique)')),
            personal_access_token: v.pipe(
              v.string(),
              v.description('GitHub PAT for private repos and push access'),
            ),
            git_user_name: v.pipe(
              v.string(),
              v.description('Required when personal_access_token is set'),
            ),
            git_user_email: v.pipe(
              v.string(),
              v.description('Required when personal_access_token is set'),
            ),
            sync_strategy: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Auto-sync interval in minutes (0 = manual only)'),
            ),
            auto_pull: v.pipe(v.boolean(), v.description('Whether to automatically pull updates')),
            local_ops_enabled: v.pipe(
              v.boolean(),
              v.description(
                'Force writes to local user ops even with a PAT (requires personal_access_token)',
              ),
            ),
            conflict_strategy: v.pipe(
              v.picklist(['override', 'align', 'ask']),
              v.description(
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
              ),
            ),
          }),
        ),
        v.description('All fields are optional. Unknown fields are silently ignored.'),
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
                v.object({
                  jobId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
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
                v.object({
                  error: v.pipe(
                    v.string(),
                    v.description('Error message'),
                    v.metadata({ examples: ['Unauthorized'] }),
                  ),
                }),
              ),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

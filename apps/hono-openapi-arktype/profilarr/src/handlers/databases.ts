import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({
                    id: type('number.integer').describe('Database instance ID'),
                    uuid: type('string.uuid').describe('Unique identifier'),
                    name: type('string').describe('Display name'),
                    repository_url: type('string').describe('GitHub repository URL'),
                    sync_strategy: type('number.integer').describe(
                      'Auto-sync interval in minutes (0 = manual only)',
                    ),
                    auto_pull: type('number.integer').describe(
                      'Whether to automatically pull updates (0 or 1)',
                    ),
                    enabled: type('number.integer').describe(
                      'Whether the database is active (0 or 1)',
                    ),
                    is_private: type('number.integer').describe(
                      'Whether the repository is private (0 or 1)',
                    ),
                    local_ops_enabled: type('number.integer').describe(
                      'Whether local ops editing is enabled (0 or 1)',
                    ),
                    'git_user_name?': type('string | null').describe('Git user name for commits'),
                    'git_user_email?': type('string | null').describe('Git user email for commits'),
                    conflict_strategy: type("'override' | 'align' | 'ask'").describe(
                      'How to handle conflicts between local tweaks and upstream updates',
                    ),
                    'last_synced_at?': type('string | null').describe(
                      'Last successful sync timestamp',
                    ),
                    created_at: type('string').describe('Creation timestamp'),
                    updated_at: type('string').describe('Last update timestamp'),
                    hasPat: type('boolean').describe(
                      'Whether a personal access token is configured',
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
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
                type({
                  id: type('number.integer').describe('Database instance ID'),
                  uuid: type('string.uuid').describe('Unique identifier'),
                  name: type('string').describe('Display name'),
                  repository_url: type('string').describe('GitHub repository URL'),
                  sync_strategy: type('number.integer').describe(
                    'Auto-sync interval in minutes (0 = manual only)',
                  ),
                  auto_pull: type('number.integer').describe(
                    'Whether to automatically pull updates (0 or 1)',
                  ),
                  enabled: type('number.integer').describe(
                    'Whether the database is active (0 or 1)',
                  ),
                  is_private: type('number.integer').describe(
                    'Whether the repository is private (0 or 1)',
                  ),
                  local_ops_enabled: type('number.integer').describe(
                    'Whether local ops editing is enabled (0 or 1)',
                  ),
                  'git_user_name?': type('string | null').describe('Git user name for commits'),
                  'git_user_email?': type('string | null').describe('Git user email for commits'),
                  conflict_strategy: type("'override' | 'align' | 'ask'").describe(
                    'How to handle conflicts between local tweaks and upstream updates',
                  ),
                  'last_synced_at?': type('string | null').describe(
                    'Last successful sync timestamp',
                  ),
                  created_at: type('string').describe('Creation timestamp'),
                  updated_at: type('string').describe('Last update timestamp'),
                  hasPat: type('boolean').describe('Whether a personal access token is configured'),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Name and repository URL are required' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '409': {
          description: 'A database with this name already exists',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'A database with this name already exists' },
            },
          },
        },
        '422': {
          description: 'Link failed (invalid URL, clone failure, bad manifest)',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Repository not found or inaccessible' },
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe('Display name (must be unique)'),
        repository_url: type('string').describe('GitHub repository URL'),
        'branch?': type('string').describe(
          "Git branch to clone (defaults to remote's default branch)",
        ),
        'personal_access_token?': type('string').describe(
          'GitHub PAT for private repos and push access',
        ),
        'git_user_name?': type('string').describe('Required when personal_access_token is set'),
        'git_user_email?': type('string').describe('Required when personal_access_token is set'),
        'sync_strategy?': type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
        'local_ops_enabled?': type('boolean').describe(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
        'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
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
                type({
                  id: type('number.integer').describe('Database instance ID'),
                  uuid: type('string.uuid').describe('Unique identifier'),
                  name: type('string').describe('Display name'),
                  repository_url: type('string').describe('GitHub repository URL'),
                  sync_strategy: type('number.integer').describe(
                    'Auto-sync interval in minutes (0 = manual only)',
                  ),
                  auto_pull: type('number.integer').describe(
                    'Whether to automatically pull updates (0 or 1)',
                  ),
                  enabled: type('number.integer').describe(
                    'Whether the database is active (0 or 1)',
                  ),
                  is_private: type('number.integer').describe(
                    'Whether the repository is private (0 or 1)',
                  ),
                  local_ops_enabled: type('number.integer').describe(
                    'Whether local ops editing is enabled (0 or 1)',
                  ),
                  'git_user_name?': type('string | null').describe('Git user name for commits'),
                  'git_user_email?': type('string | null').describe('Git user email for commits'),
                  conflict_strategy: type("'override' | 'align' | 'ask'").describe(
                    'How to handle conflicts between local tweaks and upstream updates',
                  ),
                  'last_synced_at?': type('string | null').describe(
                    'Last successful sync timestamp',
                  ),
                  created_at: type('string').describe('Creation timestamp'),
                  updated_at: type('string').describe('Last update timestamp'),
                  hasPat: type('boolean').describe('Whether a personal access token is configured'),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have read access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  id: type('number.integer').describe('Database instance ID'),
                  uuid: type('string.uuid').describe('Unique identifier'),
                  name: type('string').describe('Display name'),
                  repository_url: type('string').describe('GitHub repository URL'),
                  sync_strategy: type('number.integer').describe(
                    'Auto-sync interval in minutes (0 = manual only)',
                  ),
                  auto_pull: type('number.integer').describe(
                    'Whether to automatically pull updates (0 or 1)',
                  ),
                  enabled: type('number.integer').describe(
                    'Whether the database is active (0 or 1)',
                  ),
                  is_private: type('number.integer').describe(
                    'Whether the repository is private (0 or 1)',
                  ),
                  local_ops_enabled: type('number.integer').describe(
                    'Whether local ops editing is enabled (0 or 1)',
                  ),
                  'git_user_name?': type('string | null').describe('Git user name for commits'),
                  'git_user_email?': type('string | null').describe('Git user email for commits'),
                  conflict_strategy: type("'override' | 'align' | 'ask'").describe(
                    'How to handle conflicts between local tweaks and upstream updates',
                  ),
                  'last_synced_at?': type('string | null').describe(
                    'Last successful sync timestamp',
                  ),
                  created_at: type('string').describe('Creation timestamp'),
                  updated_at: type('string').describe('Last update timestamp'),
                  hasPat: type('boolean').describe('Whether a personal access token is configured'),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Validation error or empty body',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'No updatable fields provided' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Database not found' },
            },
          },
        },
        '409': {
          description: 'A database with this name already exists',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'A database with this name already exists' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'name?': type('string').describe('Display name (must be unique)'),
        'personal_access_token?': type('string').describe(
          'GitHub PAT for private repos and push access',
        ),
        'git_user_name?': type('string').describe('Required when personal_access_token is set'),
        'git_user_email?': type('string').describe('Required when personal_access_token is set'),
        'sync_strategy?': type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
        'local_ops_enabled?': type('boolean').describe(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
        'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        ),
      }).describe('All fields are optional. Unknown fields are silently ignored.'),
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
                type({
                  jobId: type('number.integer').describe(
                    'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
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
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Database is disabled' },
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have write access to Databases' },
            },
          },
        },
        '404': {
          description: 'Database not found',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Database not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

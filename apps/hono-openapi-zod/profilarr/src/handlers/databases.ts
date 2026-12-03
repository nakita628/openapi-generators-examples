import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z.object({
                    id: z.int().meta({ description: 'Database instance ID' }),
                    uuid: z.uuid().meta({ description: 'Unique identifier' }),
                    name: z.string().meta({ description: 'Display name' }),
                    repository_url: z.string().meta({ description: 'GitHub repository URL' }),
                    sync_strategy: z
                      .int()
                      .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
                    auto_pull: z
                      .int()
                      .meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
                    enabled: z
                      .int()
                      .meta({ description: 'Whether the database is active (0 or 1)' }),
                    is_private: z
                      .int()
                      .meta({ description: 'Whether the repository is private (0 or 1)' }),
                    local_ops_enabled: z
                      .int()
                      .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
                    git_user_name: z
                      .string()
                      .nullable()
                      .meta({ description: 'Git user name for commits' })
                      .exactOptional(),
                    git_user_email: z
                      .string()
                      .nullable()
                      .meta({ description: 'Git user email for commits' })
                      .exactOptional(),
                    conflict_strategy: z
                      .enum(['override', 'align', 'ask'])
                      .meta({
                        description:
                          'How to handle conflicts between local tweaks and upstream updates',
                      }),
                    last_synced_at: z
                      .string()
                      .nullable()
                      .meta({ description: 'Last successful sync timestamp' })
                      .exactOptional(),
                    created_at: z.string().meta({ description: 'Creation timestamp' }),
                    updated_at: z.string().meta({ description: 'Last update timestamp' }),
                    hasPat: z
                      .boolean()
                      .meta({ description: 'Whether a personal access token is configured' }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  id: z.int().meta({ description: 'Database instance ID' }),
                  uuid: z.uuid().meta({ description: 'Unique identifier' }),
                  name: z.string().meta({ description: 'Display name' }),
                  repository_url: z.string().meta({ description: 'GitHub repository URL' }),
                  sync_strategy: z
                    .int()
                    .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
                  auto_pull: z
                    .int()
                    .meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
                  enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
                  is_private: z
                    .int()
                    .meta({ description: 'Whether the repository is private (0 or 1)' }),
                  local_ops_enabled: z
                    .int()
                    .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
                  git_user_name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user name for commits' })
                    .exactOptional(),
                  git_user_email: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user email for commits' })
                    .exactOptional(),
                  conflict_strategy: z
                    .enum(['override', 'align', 'ask'])
                    .meta({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                  last_synced_at: z
                    .string()
                    .nullable()
                    .meta({ description: 'Last successful sync timestamp' })
                    .exactOptional(),
                  created_at: z.string().meta({ description: 'Creation timestamp' }),
                  updated_at: z.string().meta({ description: 'Last update timestamp' }),
                  hasPat: z
                    .boolean()
                    .meta({ description: 'Whether a personal access token is configured' }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
      z.object({
        name: z.string().meta({ description: 'Display name (must be unique)' }),
        repository_url: z.string().meta({ description: 'GitHub repository URL' }),
        branch: z
          .string()
          .meta({ description: "Git branch to clone (defaults to remote's default branch)" })
          .exactOptional(),
        personal_access_token: z
          .string()
          .meta({ description: 'GitHub PAT for private repos and push access' })
          .exactOptional(),
        git_user_name: z
          .string()
          .meta({ description: 'Required when personal_access_token is set' })
          .exactOptional(),
        git_user_email: z
          .string()
          .meta({ description: 'Required when personal_access_token is set' })
          .exactOptional(),
        sync_strategy: z
          .int()
          .default(0)
          .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
          .exactOptional(),
        auto_pull: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to automatically pull updates' })
          .exactOptional(),
        local_ops_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Force writes to local user ops even with a PAT (requires personal_access_token)',
          })
          .exactOptional(),
        conflict_strategy: z
          .enum(['override', 'align', 'ask'])
          .default('override')
          .meta({
            description:
              'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
          })
          .exactOptional(),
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
                z.object({
                  id: z.int().meta({ description: 'Database instance ID' }),
                  uuid: z.uuid().meta({ description: 'Unique identifier' }),
                  name: z.string().meta({ description: 'Display name' }),
                  repository_url: z.string().meta({ description: 'GitHub repository URL' }),
                  sync_strategy: z
                    .int()
                    .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
                  auto_pull: z
                    .int()
                    .meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
                  enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
                  is_private: z
                    .int()
                    .meta({ description: 'Whether the repository is private (0 or 1)' }),
                  local_ops_enabled: z
                    .int()
                    .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
                  git_user_name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user name for commits' })
                    .exactOptional(),
                  git_user_email: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user email for commits' })
                    .exactOptional(),
                  conflict_strategy: z
                    .enum(['override', 'align', 'ask'])
                    .meta({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                  last_synced_at: z
                    .string()
                    .nullable()
                    .meta({ description: 'Last successful sync timestamp' })
                    .exactOptional(),
                  created_at: z.string().meta({ description: 'Creation timestamp' }),
                  updated_at: z.string().meta({ description: 'Last update timestamp' }),
                  hasPat: z
                    .boolean()
                    .meta({ description: 'Whether a personal access token is configured' }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  id: z.int().meta({ description: 'Database instance ID' }),
                  uuid: z.uuid().meta({ description: 'Unique identifier' }),
                  name: z.string().meta({ description: 'Display name' }),
                  repository_url: z.string().meta({ description: 'GitHub repository URL' }),
                  sync_strategy: z
                    .int()
                    .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
                  auto_pull: z
                    .int()
                    .meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
                  enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
                  is_private: z
                    .int()
                    .meta({ description: 'Whether the repository is private (0 or 1)' }),
                  local_ops_enabled: z
                    .int()
                    .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
                  git_user_name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user name for commits' })
                    .exactOptional(),
                  git_user_email: z
                    .string()
                    .nullable()
                    .meta({ description: 'Git user email for commits' })
                    .exactOptional(),
                  conflict_strategy: z
                    .enum(['override', 'align', 'ask'])
                    .meta({
                      description:
                        'How to handle conflicts between local tweaks and upstream updates',
                    }),
                  last_synced_at: z
                    .string()
                    .nullable()
                    .meta({ description: 'Last successful sync timestamp' })
                    .exactOptional(),
                  created_at: z.string().meta({ description: 'Creation timestamp' }),
                  updated_at: z.string().meta({ description: 'Last update timestamp' }),
                  hasPat: z
                    .boolean()
                    .meta({ description: 'Whether a personal access token is configured' }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Display name (must be unique)' }).exactOptional(),
          personal_access_token: z
            .string()
            .meta({ description: 'GitHub PAT for private repos and push access' })
            .exactOptional(),
          git_user_name: z
            .string()
            .meta({ description: 'Required when personal_access_token is set' })
            .exactOptional(),
          git_user_email: z
            .string()
            .meta({ description: 'Required when personal_access_token is set' })
            .exactOptional(),
          sync_strategy: z
            .int()
            .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
            .exactOptional(),
          auto_pull: z
            .boolean()
            .meta({ description: 'Whether to automatically pull updates' })
            .exactOptional(),
          local_ops_enabled: z
            .boolean()
            .meta({
              description:
                'Force writes to local user ops even with a PAT (requires personal_access_token)',
            })
            .exactOptional(),
          conflict_strategy: z
            .enum(['override', 'align', 'ask'])
            .meta({
              description:
                'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
            })
            .exactOptional(),
        })
        .meta({ description: 'All fields are optional. Unknown fields are silently ignored.' }),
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
                z.object({
                  jobId: z
                    .int()
                    .meta({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

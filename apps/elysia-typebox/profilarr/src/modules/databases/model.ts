import { t, type UnwrapSchema } from 'elysia'

export const DatabasesModel = {
  listDatabasesResponse200: t.Array(
    t.Object({
      id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
      uuid: t.String({ format: 'uuid', description: 'Unique identifier' }),
      name: t.String({ description: 'Display name' }),
      repository_url: t.String({ description: 'GitHub repository URL' }),
      sync_strategy: t.Integer({
        maximum: 9007199254740991,
        description: 'Auto-sync interval in minutes (0 = manual only)',
      }),
      auto_pull: t.Integer({
        maximum: 9007199254740991,
        description: 'Whether to automatically pull updates (0 or 1)',
      }),
      enabled: t.Integer({
        maximum: 9007199254740991,
        description: 'Whether the database is active (0 or 1)',
      }),
      is_private: t.Integer({
        maximum: 9007199254740991,
        description: 'Whether the repository is private (0 or 1)',
      }),
      local_ops_enabled: t.Integer({
        maximum: 9007199254740991,
        description: 'Whether local ops editing is enabled (0 or 1)',
      }),
      git_user_name: t.Optional(
        t.Union([t.String({ description: 'Git user name for commits' }), t.Null()]),
      ),
      git_user_email: t.Optional(
        t.Union([t.String({ description: 'Git user email for commits' }), t.Null()]),
      ),
      conflict_strategy: t.UnionEnum(['override', 'align', 'ask'], {
        description: 'How to handle conflicts between local tweaks and upstream updates',
        default: undefined,
      }),
      last_synced_at: t.Optional(
        t.Union([t.String({ description: 'Last successful sync timestamp' }), t.Null()]),
      ),
      created_at: t.String({ description: 'Creation timestamp' }),
      updated_at: t.String({ description: 'Last update timestamp' }),
      hasPat: t.Boolean({ description: 'Whether a personal access token is configured' }),
    }),
  ),
  listDatabasesResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  listDatabasesResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createDatabaseBody: t.Object({
    name: t.String({ description: 'Display name (must be unique)' }),
    repository_url: t.String({ description: 'GitHub repository URL' }),
    branch: t.Optional(
      t.String({ description: "Git branch to clone (defaults to remote's default branch)" }),
    ),
    personal_access_token: t.Optional(
      t.String({ description: 'GitHub PAT for private repos and push access' }),
    ),
    git_user_name: t.Optional(
      t.String({ description: 'Required when personal_access_token is set' }),
    ),
    git_user_email: t.Optional(
      t.String({ description: 'Required when personal_access_token is set' }),
    ),
    sync_strategy: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Auto-sync interval in minutes (0 = manual only)',
        default: 0,
      }),
    ),
    auto_pull: t.Optional(
      t.Boolean({ description: 'Whether to automatically pull updates', default: false }),
    ),
    local_ops_enabled: t.Optional(
      t.Boolean({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        default: false,
      }),
    ),
    conflict_strategy: t.Optional(
      t.UnionEnum(['override', 'align', 'ask'], {
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        default: 'override',
      }),
    ),
  }),
  createDatabaseResponse201: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
    uuid: t.String({ format: 'uuid', description: 'Unique identifier' }),
    name: t.String({ description: 'Display name' }),
    repository_url: t.String({ description: 'GitHub repository URL' }),
    sync_strategy: t.Integer({
      maximum: 9007199254740991,
      description: 'Auto-sync interval in minutes (0 = manual only)',
    }),
    auto_pull: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether to automatically pull updates (0 or 1)',
    }),
    enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the database is active (0 or 1)',
    }),
    is_private: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the repository is private (0 or 1)',
    }),
    local_ops_enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether local ops editing is enabled (0 or 1)',
    }),
    git_user_name: t.Optional(
      t.Union([t.String({ description: 'Git user name for commits' }), t.Null()]),
    ),
    git_user_email: t.Optional(
      t.Union([t.String({ description: 'Git user email for commits' }), t.Null()]),
    ),
    conflict_strategy: t.UnionEnum(['override', 'align', 'ask'], {
      description: 'How to handle conflicts between local tweaks and upstream updates',
      default: undefined,
    }),
    last_synced_at: t.Optional(
      t.Union([t.String({ description: 'Last successful sync timestamp' }), t.Null()]),
    ),
    created_at: t.String({ description: 'Creation timestamp' }),
    updated_at: t.String({ description: 'Last update timestamp' }),
    hasPat: t.Boolean({ description: 'Whether a personal access token is configured' }),
  }),
  createDatabaseResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createDatabaseResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createDatabaseResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createDatabaseResponse409: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createDatabaseResponse422: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getDatabaseParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getDatabaseResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
    uuid: t.String({ format: 'uuid', description: 'Unique identifier' }),
    name: t.String({ description: 'Display name' }),
    repository_url: t.String({ description: 'GitHub repository URL' }),
    sync_strategy: t.Integer({
      maximum: 9007199254740991,
      description: 'Auto-sync interval in minutes (0 = manual only)',
    }),
    auto_pull: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether to automatically pull updates (0 or 1)',
    }),
    enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the database is active (0 or 1)',
    }),
    is_private: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the repository is private (0 or 1)',
    }),
    local_ops_enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether local ops editing is enabled (0 or 1)',
    }),
    git_user_name: t.Optional(
      t.Union([t.String({ description: 'Git user name for commits' }), t.Null()]),
    ),
    git_user_email: t.Optional(
      t.Union([t.String({ description: 'Git user email for commits' }), t.Null()]),
    ),
    conflict_strategy: t.UnionEnum(['override', 'align', 'ask'], {
      description: 'How to handle conflicts between local tweaks and upstream updates',
      default: undefined,
    }),
    last_synced_at: t.Optional(
      t.Union([t.String({ description: 'Last successful sync timestamp' }), t.Null()]),
    ),
    created_at: t.String({ description: 'Creation timestamp' }),
    updated_at: t.String({ description: 'Last update timestamp' }),
    hasPat: t.Boolean({ description: 'Whether a personal access token is configured' }),
  }),
  getDatabaseResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getDatabaseResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getDatabaseResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteDatabaseParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDatabaseResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteDatabaseResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteDatabaseResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateDatabaseParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateDatabaseBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'Display name (must be unique)' })),
      personal_access_token: t.Optional(
        t.String({ description: 'GitHub PAT for private repos and push access' }),
      ),
      git_user_name: t.Optional(
        t.String({ description: 'Required when personal_access_token is set' }),
      ),
      git_user_email: t.Optional(
        t.String({ description: 'Required when personal_access_token is set' }),
      ),
      sync_strategy: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Auto-sync interval in minutes (0 = manual only)',
        }),
      ),
      auto_pull: t.Optional(t.Boolean({ description: 'Whether to automatically pull updates' })),
      local_ops_enabled: t.Optional(
        t.Boolean({
          description:
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
        }),
      ),
      conflict_strategy: t.Optional(
        t.UnionEnum(['override', 'align', 'ask'], {
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
          default: undefined,
        }),
      ),
    },
    { description: 'All fields are optional. Unknown fields are silently ignored.' },
  ),
  updateDatabaseResponse200: t.Object({
    id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
    uuid: t.String({ format: 'uuid', description: 'Unique identifier' }),
    name: t.String({ description: 'Display name' }),
    repository_url: t.String({ description: 'GitHub repository URL' }),
    sync_strategy: t.Integer({
      maximum: 9007199254740991,
      description: 'Auto-sync interval in minutes (0 = manual only)',
    }),
    auto_pull: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether to automatically pull updates (0 or 1)',
    }),
    enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the database is active (0 or 1)',
    }),
    is_private: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether the repository is private (0 or 1)',
    }),
    local_ops_enabled: t.Integer({
      maximum: 9007199254740991,
      description: 'Whether local ops editing is enabled (0 or 1)',
    }),
    git_user_name: t.Optional(
      t.Union([t.String({ description: 'Git user name for commits' }), t.Null()]),
    ),
    git_user_email: t.Optional(
      t.Union([t.String({ description: 'Git user email for commits' }), t.Null()]),
    ),
    conflict_strategy: t.UnionEnum(['override', 'align', 'ask'], {
      description: 'How to handle conflicts between local tweaks and upstream updates',
      default: undefined,
    }),
    last_synced_at: t.Optional(
      t.Union([t.String({ description: 'Last successful sync timestamp' }), t.Null()]),
    ),
    created_at: t.String({ description: 'Creation timestamp' }),
    updated_at: t.String({ description: 'Last update timestamp' }),
    hasPat: t.Boolean({ description: 'Whether a personal access token is configured' }),
  }),
  updateDatabaseResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateDatabaseResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateDatabaseResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateDatabaseResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateDatabaseResponse409: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  syncDatabaseParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  syncDatabaseResponse202: t.Object({
    jobId: t.Integer({
      maximum: 9007199254740991,
      description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
    }),
  }),
  syncDatabaseResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  syncDatabaseResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  syncDatabaseResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  syncDatabaseResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type DatabasesModel = {
  [k in keyof typeof DatabasesModel]: UnwrapSchema<(typeof DatabasesModel)[k]>
}

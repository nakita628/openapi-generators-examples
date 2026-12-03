import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
    .output(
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
          enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
          is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
          local_ops_enabled: type('number.integer').describe(
            'Whether local ops editing is enabled (0 or 1)',
          ),
          'git_user_name?': type('string | null').describe('Git user name for commits'),
          'git_user_email?': type('string | null').describe('Git user email for commits'),
          conflict_strategy: type("'override' | 'align' | 'ask'").describe(
            'How to handle conflicts between local tweaks and upstream updates',
          ),
          'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
          created_at: type('string').describe('Creation timestamp'),
          updated_at: type('string').describe('Last update timestamp'),
          hasPat: type('boolean').describe('Whether a personal access token is configured'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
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
    )
    .output(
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
        enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
        is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
        local_ops_enabled: type('number.integer').describe(
          'Whether local ops editing is enabled (0 or 1)',
        ),
        'git_user_name?': type('string | null').describe('Git user name for commits'),
        'git_user_email?': type('string | null').describe('Git user email for commits'),
        conflict_strategy: type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts between local tweaks and upstream updates',
        ),
        'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
        hasPat: type('boolean').describe('Whether a personal access token is configured'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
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
        enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
        is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
        local_ops_enabled: type('number.integer').describe(
          'Whether local ops editing is enabled (0 or 1)',
        ),
        'git_user_name?': type('string | null').describe('Git user name for commits'),
        'git_user_email?': type('string | null').describe('Git user email for commits'),
        conflict_strategy: type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts between local tweaks and upstream updates',
        ),
        'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
        hasPat: type('boolean').describe('Whether a personal access token is configured'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDatabasesId: t.procedure
    .input(
      type({
        id: 'number.integer',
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
      }),
    )
    .output(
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
        enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
        is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
        local_ops_enabled: type('number.integer').describe(
          'Whether local ops editing is enabled (0 or 1)',
        ),
        'git_user_name?': type('string | null').describe('Git user name for commits'),
        'git_user_email?': type('string | null').describe('Git user email for commits'),
        conflict_strategy: type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts between local tweaks and upstream updates',
        ),
        'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
        hasPat: type('boolean').describe('Whether a personal access token is configured'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesIdSync: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        jobId: type('number.integer').describe('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

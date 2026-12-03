import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const databasesHandler = new Hono()
  .get('/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/databases',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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

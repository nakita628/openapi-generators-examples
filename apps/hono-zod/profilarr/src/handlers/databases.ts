import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const databasesHandler = new Hono()
  .get('/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/databases',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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

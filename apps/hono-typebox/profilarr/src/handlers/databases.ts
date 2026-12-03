import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const databasesHandler = new Hono()
  .get('/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/databases',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Display name (must be unique)' }),
        repository_url: Type.String({ description: 'GitHub repository URL' }),
        branch: Type.Optional(
          Type.String({ description: "Git branch to clone (defaults to remote's default branch)" }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:id',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:id',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:id',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:id/sync',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )

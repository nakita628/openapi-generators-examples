import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const databasesHandler = new Hono()
  .get('/databases', (c) => { throw new Error('Not implemented') })
  .post(
    '/databases',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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

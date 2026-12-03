import { t, type UnwrapSchema } from 'elysia'

export const MigrationsModel = {
  GetMigrationParams: t.Object({
    migrationId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  GetMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMigrationsQuery: t.Object({
    sortByAttribute: t.Optional(
      t.UnionEnum(['V1_BOT_NAME', 'MIGRATION_DATE_TIME'], { default: undefined }),
    ),
    sortByOrder: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    v1BotNameContains: t.Optional(
      t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 2, maxLength: 50 }),
    ),
    migrationStatusEquals: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED'], { default: undefined }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
  }),
  GetMigrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMigrationBody: t.Object({
    v1BotName: t.String({
      pattern: '^([A-Za-z]_?)+$',
      minLength: 2,
      maxLength: 50,
      description: 'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
    }),
    v1BotVersion: t.String({
      pattern: '\\$LATEST|[0-9]+',
      minLength: 1,
      maxLength: 64,
      description:
        'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
    }),
    v2BotName: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
    }),
    v2BotRole: t.String({
      pattern: '^arn:[\\w\\-]+:iam::[\\d]{12}:role/.+$',
      minLength: 20,
      maxLength: 2048,
      description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.',
    }),
    migrationStrategy: t.UnionEnum(['CREATE_NEW', 'UPDATE_EXISTING'], {
      description:
        "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
      default: undefined,
    }),
  }),
} as const

export type MigrationsModel = {
  [k in keyof typeof MigrationsModel]: UnwrapSchema<(typeof MigrationsModel)[k]>
}

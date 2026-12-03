import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetMigrationResponseSchema,
  GetMigrationsResponseSchema,
  StartMigrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const migrationsRouter = t.router({
  getMigrationsMigrationId: t.procedure
    .input(
      type({
        migrationId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(GetMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrations: t.procedure
    .input(
      type({
        'sortByAttribute?': "'V1_BOT_NAME' | 'MIGRATION_DATE_TIME'",
        'sortByOrder?': "'ASCENDING' | 'DESCENDING'",
        'v1BotNameContains?': type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'migrationStatusEquals?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
      }),
    )
    .output(GetMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrations: t.procedure
    .input(
      type({
        v1BotName: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.'),
        v1BotVersion: type('string')
          .and(/\$LATEST|[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
          ),
        v2BotName: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
          ),
        v2BotRole: type('string')
          .and(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.'),
        migrationStrategy: type("'CREATE_NEW' | 'UPDATE_EXISTING'").describe(
          "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
        ),
      }),
    )
    .output(StartMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

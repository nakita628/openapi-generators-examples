import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DefaultSchema,
  ProjectSavedFilterSchema,
  ProjectSchema,
  URLRewritingRulesSerializerSchema,
  UrlsAggsQueriesSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(ProjectSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project_slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(URLRewritingRulesSerializerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
          previous: Schema.optionalKey(Schema.String.annotate({ description: '', readOnly: true })),
          results: Schema.optionalKey(
            Schema.Array(ProjectSavedFilterSchema).annotate({ description: '', readOnly: true }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '', readOnly: true }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFiltersIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          identifier: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSavedFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugUrlsAggs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project_slug: Schema.String,
          area: Schema.Literals(['current', 'disappeared', 'new']).pipe(
            Schema.withDecodingDefault(Effect.succeed('current')),
          ),
          last_analysis_slug: Schema.optionalKey(Schema.String),
          nb_analyses: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          body: UrlsAggsQueriesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

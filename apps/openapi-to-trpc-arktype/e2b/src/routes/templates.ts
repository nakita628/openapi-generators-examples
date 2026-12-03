import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignTemplateTagsRequestSchema,
  AssignedTemplateTagsSchema,
  DeleteTemplateTagsRequestSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  TemplateAliasResponseSchema,
  TemplateBuildFileUploadSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  TemplateBuildStatusSchema,
  TemplateBuildWithTagsSchema,
  TemplateSchema,
  TemplateTagAssignmentsResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagSchema,
  TemplateTagsCountResponseSchema,
  TemplateWithBuildsSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateIDFilesHash: t.procedure
    .input(
      type({
        templateID: 'string',
        hash: type('string')
          .and(/^[0-9a-f]{64}$/)
          .describe('Hash of the files (lowercase hex SHA-256)'),
      }),
    )
    .output(TemplateBuildFileUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      type({
        'teamID?': type('string').describe(
          'Identifier of the team, as its UUID or its public project ID (prj_)',
        ),
      }),
    )
    .output(type(TemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateID: t.procedure
    .input(
      type({
        templateID: 'string',
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(TemplateWithBuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateID: t.procedure.input(type({ templateID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTemplatesTemplateID: t.procedure
    .input(
      type({
        templateID: 'string',
        'public?': type('boolean').describe(
          'Whether the template is public or only accessible by the team',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuilds: t.procedure
    .input(
      type({
        templateID: 'string',
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'statuses?': type(TemplateBuildStatusSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tags?': type('string[]').and(type('unknown[] <= 100')),
      }),
    )
    .output(type(TemplateBuildWithTagsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDStatus: t.procedure
    .input(
      type({
        templateID: 'string',
        buildID: 'string',
        'logsOffset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        'level?': LogLevelSchema,
      }),
    )
    .output(TemplateBuildInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDLogs: t.procedure
    .input(
      type({
        templateID: 'string',
        buildID: 'string',
        'cursor?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        'direction?': LogsDirectionSchema,
        'level?': LogLevelSchema,
        'source?': LogsSourceSchema,
      }),
    )
    .output(TemplateBuildLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTags: t.procedure
    .input(AssignTemplateTagsRequestSchema)
    .output(AssignedTemplateTagsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTags: t.procedure.input(DeleteTemplateTagsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesTemplateIDTags: t.procedure
    .input(type({ templateID: 'string' }))
    .output(type(TemplateTagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsGroups: t.procedure
    .input(
      type({
        templateID: 'string',
        'assignmentLimit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 25',
        'tagsLimit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'tagsCursor?': 'string',
        'search?': type('string')
          .and(/^[a-z0-9._-]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'sort?': "'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'",
      }),
    )
    .output(TemplateTagGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsCount: t.procedure
    .input(type({ templateID: 'string' }))
    .output(TemplateTagsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsExists: t.procedure
    .input(
      type({
        templateID: 'string',
        tag: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(TemplateTagExistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsTagAssignments: t.procedure
    .input(
      type({
        templateID: 'string',
        tag: type('string').describe('Tag name'),
        'cursor?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(TemplateTagAssignmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesAliasesAlias: t.procedure
    .input(type({ alias: type('string').describe('Template alias') }))
    .output(TemplateAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

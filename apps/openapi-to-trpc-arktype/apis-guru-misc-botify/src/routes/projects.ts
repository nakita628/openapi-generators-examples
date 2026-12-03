import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
    .input(type({ username: 'string', 'page?': 'number.integer', 'size?': 'number.integer' }))
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(ProjectSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator: t.procedure
    .input(type({ username: 'string', project_slug: 'string' }))
    .output(URLRewritingRulesSerializerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFilters: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        'page?': 'number.integer',
        'size?': 'number.integer',
      }),
    )
    .output(
      type({
        'count?': type('number.integer').describe(''),
        'next?': type('string').describe(''),
        'page?': type('number.integer').describe(''),
        'previous?': type('string').describe(''),
        'results?': type(ProjectSavedFilterSchema).array().describe(''),
        'size?': type('number.integer').describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsUsernameProjectSlugFiltersIdentifier: t.procedure
    .input(type({ username: 'string', project_slug: 'string', identifier: 'string' }))
    .output(ProjectSavedFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsUsernameProjectSlugUrlsAggs: t.procedure
    .input(
      type({
        username: 'string',
        project_slug: 'string',
        'area?': "'current' | 'disappeared' | 'new'",
        'last_analysis_slug?': 'string',
        'nb_analyses?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(DefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
